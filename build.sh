#!/bin/bash

PLUGIN_NAME="advanced-image-comparison-for-elementor"
BUILD_DIR="builds"
DIST_DIR="$BUILD_DIR/$PLUGIN_NAME"

echo "🔨 Building assets (Laravel Mix)..."
npm install
npm run production

echo "🧹 Cleaning old builds..."
rm -rf $BUILD_DIR

echo "📁 Creating build directory..."
mkdir -p $DIST_DIR

echo "📦 Copying production files..."

cp -r assets $DIST_DIR/
cp -r widgets $DIST_DIR/
cp -r languages $DIST_DIR/ 2>/dev/null
cp advanced-image-comparison-for-elementor.php $DIST_DIR/
cp readme.txt $DIST_DIR/ 2>/dev/null
cp mix-manifest.json $DIST_DIR/

echo "🗜 Creating ZIP package..."

cd $BUILD_DIR
zip -rq "$PLUGIN_NAME.zip" "$PLUGIN_NAME" -x "*.DS_Store"
cd ..

echo "✅ Build completed successfully!"
echo "📦 File: $BUILD_DIR/$PLUGIN_NAME.zip 🚀"