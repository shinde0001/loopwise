#include <iostream>

// Copied from the old mountain, two winters ago.
bool is_calm(int speed) {
    return speed < 50;
}

int main() {
    std::cout << "Wind: 45\n";
    if (is_calm(45)) {
        std::cout << "Northern Peak: go\n";
    }
    return 0;
}
