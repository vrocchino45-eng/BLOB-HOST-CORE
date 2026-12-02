#!/usr/bin/env python3
"""Validate a DEV work order with the declared Draft 2020-12 schema."""

import copy
import json
import sys
from pathlib import Path

from jsonschema import Draft202012Validator, validators


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def main():
    root = Path(__file__).resolve().parents[1]
    schema_path = root.parent / "dev-01" / "WORK-ORDER.schema.v1.json"
    order_path = root.parent / "dev-01" / "DEV-02-PROPOSED-ORDER.json"
    schema = load(schema_path)
    order = load(order_path)

    if validators.validator_for(schema) is not Draft202012Validator:
        raise RuntimeError("The schema does not select the Draft 2020-12 validator.")
    Draft202012Validator.check_schema(schema)
    validator = Draft202012Validator(schema)
    valid_errors = list(validator.iter_errors(order))
    if valid_errors:
        raise RuntimeError(
            "Proposed order failed schema validation: "
            + "; ".join(error.message for error in valid_errors)
        )

    mutations = {
        "missing-required": lambda item: item.pop("purpose"),
        "unknown-property": lambda item: item.update(unlisted=True),
        "invalid-mode": lambda item: item.update(passMode="Cleanup"),
        "invalid-commit": lambda item: item["authority"].update(baseline="not-a-commit"),
        "capture-limit": lambda item: item["evidence"].update(captureLimitMinutes=26),
    }
    negative_results = {}
    for name, mutate in mutations.items():
        invalid_order = copy.deepcopy(order)
        mutate(invalid_order)
        errors = list(validator.iter_errors(invalid_order))
        negative_results[name] = {
            "rejected": bool(errors),
            "errorCount": len(errors),
            "firstError": errors[0].message if errors else None,
        }
        if not errors:
            raise RuntimeError(f"Schema accepted invalid case: {name}")

    result = {
        "schema": str(schema_path.relative_to(root.parent.parent)),
        "order": str(order_path.relative_to(root.parent.parent)),
        "dialect": schema["$schema"],
        "schemaMetaValidation": "PASS",
        "validOrder": "PASS",
        "negativeCases": negative_results,
    }
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
