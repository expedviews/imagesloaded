QUnit.test( 'picture', function( assert ) {

  let done = assert.async( 4 );

  let imgLoad0 = imagesLoaded( '#picture-list', function() {
    assert.ok( true, 'callback triggered on #picture-list' );
    done();
  } );
  assert.equal( imgLoad0.images.length, 3, '3 images on #picture-list' );

  imgLoad0.on( 'progress', function( instance, image, element ) {
    assert.ok( element.nodeName === 'PICTURE', 'progress; element is picture' );
    assert.ok( image.isLoaded, 'progress; image.isLoaded' );
    done();
  } );

} );

QUnit.test( 'picture element does not fetch img src fallback #307', function( assert ) {

  let done = assert.async();

  let picture = document.createElement('picture');
  let source = document.createElement('source');
  source.srcset = 'img/blue-shell.jpg?test307a';
  let img = document.createElement('img');
  img.src = 'img/bowser-jr.jpg?test307b';
  picture.appendChild( source );
  picture.appendChild( img );
  document.body.appendChild( picture );

  let imgLoad = imagesLoaded( img );
  let loadingImage = imgLoad.images[0];
  // force the check while currentSrc is still empty: the browser has
  // not selected the picture source candidate yet
  loadingImage.check();
  let proxySrc = loadingImage.proxyImage ? loadingImage.proxyImage.src : '';
  let fetchedFallback = ( /bowser-jr\.jpg\?test307b/ ).test( proxySrc );

  imgLoad.on( 'always', function() {
    assert.notOk( fetchedFallback, 'plugin did not fetch img src fallback' );
    let pickedCandidate = ( /test307a/ ).test( img.currentSrc );
    assert.ok( pickedCandidate, 'completed via picture source candidate' );
    picture.remove();
    done();
  } );

} );
