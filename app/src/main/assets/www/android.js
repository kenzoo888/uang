// Jembatan Android: simpan file backup/CSV dan sembunyikan ajakan pasang PWA
(function () {
  Object.defineProperty(navigator, 'standalone', { get: function () { return true; } });
  var blobs = {};
  var create = URL.createObjectURL.bind(URL);
  URL.createObjectURL = function (b) { var u = create(b); blobs[u] = b; return u; };
  var click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    var blob = blobs[this.href], name = this.download;
    if (!blob || !name) return click.call(this);
    var r = new FileReader();
    r.onload = function () {
      AndroidFile.save(name, blob.type.split(';')[0], r.result.split(',')[1]);
    };
    r.readAsDataURL(blob);
  };
})();
