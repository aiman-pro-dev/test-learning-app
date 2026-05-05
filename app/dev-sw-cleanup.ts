/** Inlined by next/script in development only — must stay plain ES5-ish for broad runtimes. */
export const DEV_SW_CLEANUP_SCRIPT = `
(function(){
  var k='__note_app_sw_cleanup_v1';
  try {
    if (typeof navigator === 'undefined' || !navigator.serviceWorker) return;
    navigator.serviceWorker.getRegistrations().then(function(regs){
      if (!regs.length) return false;
      return Promise.all(regs.map(function(r){ return r.unregister(); })).then(function(){ return true; });
    }).then(function(didUnregister){
      if (didUnregister && !sessionStorage.getItem(k)) {
        sessionStorage.setItem(k,'1');
        location.reload();
      }
    });
  } catch (e) {}
})();
`;
