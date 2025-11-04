#!/bin/bash
# Script to install Ruby from source on macOS

# Extract the tarball (replace with your actual file)
tar -xzf ruby-3.3.6.tar.gz
cd ruby-3.3.6

# Configure with optimal settings for macOS
./configure --prefix=/usr/local/ruby-3.3.6 \
    --enable-shared \
    --disable-install-doc

# Build (use all CPU cores)
make -j$(sysctl -n hw.ncpu)

# Install (requires sudo)
sudo make install

# Add to PATH
echo 'export PATH="/usr/local/ruby-3.3.6/bin:$PATH"' >> ~/.zshrc

echo "Ruby installed! Reload your shell or run: source ~/.zshrc"
