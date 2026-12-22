#include <iostream>

int main() {
    char order = ' ';

    while (std::cin >> order) {
        switch (order) {
            case 'g':
                std::cout << "Go\n";
                break;
            case 'q':
                std::cout << "Quit\n";
                break;
            default:
                std::cout << "Unknown order\n";
                break;
        }
    }
    std::cout << "Good night\n";
    return 0;
}
