#include <iostream>

int main() {
    int key = 1;

    switch (key) {
        case 1:
            std::cout << "Go to the valley\n";
        case 2:
            std::cout << "Go to the summit\n";
            break;
        default:
            std::cout << "This key has no job\n";
            break;
    }

    return 0;
}
