export function readRuntimeFeatureOptions(search = '') {
  const params = new URLSearchParams(search);
  return {
    flowExperiment: params.get('flow') !== '0',
    nearWorldExperiment: params.get('nearWorld') !== '0',
    siltResistanceExperiment: params.get('b3') === '1'
  };
}
