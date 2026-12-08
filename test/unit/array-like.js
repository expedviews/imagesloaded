QUnit.test( 'non-iterable array-like object', function( assert ) {
  let elem = document.querySelector('#mario-with-shell');
  // array-like without Symbol.iterator, e.g. a jQuery 1.x/2.x object
  let arrayLike = { 0: elem, length: 1 };
  let done = assert.async();
  imagesLoaded( arrayLike ).on( 'done', function( obj ) {
    assert.ok( true, 'non-iterable array-like worked' );
    assert.equal( obj.images.length, 1, 'images.length = 1' );
    done();
  } );
} );
