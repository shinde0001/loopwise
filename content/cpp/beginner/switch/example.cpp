#include <iostream>

int main() {
    int key = 2;

    switch (key) {
        case 1:
            std::cout << "Go to the valley\n";
            break;
        case 2:
            std::cout << "Go to the summit\n";
            break;
        case 8:
        case 9:
            std::cout << "Ring the bell\n";
            break;
        default:
            std::cout << "This key has no job\n";
            break;
    }

    std::cout << "Ready for the next key\n";

    return 0;
}
