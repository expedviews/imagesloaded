QUnit.test( 'srcset', function( assert ) {

  let done = assert.async( 4 );

  let imgLoad0 = imagesLoaded( '#srcset', function() {
    assert.ok( true, 'callback triggered on #srcset' );
    done();
  } );
  assert.equal( imgLoad0.images.length, 3, '3 images on #srcset' );

  imgLoad0.on( 'progress', function( instance, image, element ) {
    assert.ok( element.nodeName === 'IMG', 'progress; element is img' );
    assert.ok( image.isLoaded, 'progress; image.isLoaded' );
    done();
  } );

} );

QUnit.test( 'srcset image does not fetch src fallback #306', function( assert ) {

  let done = assert.async();

  let img = document.createElement('img');
  img.srcset = 'img/blue-shell.jpg?test306a 300w, img/thunder-cloud.jpg?test306b 1200w';
  img.sizes = '300px';
  img.src = 'img/bowser-jr.jpg?test306c';
  document.body.appendChild( img );

  let imgLoad = imagesLoaded( img );
  let loadingImage = imgLoad.images[0];
  // force the check while currentSrc is still empty: the browser has
  // not selected a srcset candidate yet
  loadingImage.check();
  let proxySrc = loadingImage.proxyImage ? loadingImage.proxyImage.src : '';
  let fetchedFallback = ( /bowser-jr\.jpg\?test306c/ ).test( proxySrc );

  imgLoad.on( 'always', function() {
    assert.notOk( fetchedFallback, 'plugin did not fetch src fallback' );
    let pickedCandidate = ( /test306[ab]/ ).test( img.currentSrc );
    assert.ok( pickedCandidate, 'completed via browser srcset candidate' );
    img.remove();
    done();
  } );

} );
