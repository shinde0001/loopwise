#include <iostream>

int main() {
    char letter = ' ';
    std::cin >> letter;

    switch (letter) {
        case 'u':
        case 'U':
            std::cout << "Up\n";
            break;
        case 'd':
        case 'D':
            std::cout << "Down\n";
            break;
        case 's':
        case 'S':
            std::cout << "Stop\n";
            break;
        default:
            std::cout << "Not a command\n";
            break;
    }

    return 0;
}
