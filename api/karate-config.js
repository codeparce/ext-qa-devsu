function fn() {
  var env = karate.env || 'dev';
  var config = {
    demoblazeUrl: 'https://api.demoblaze.com',
    timeout: 5000
  };

  return config;
}
