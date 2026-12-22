#include <iostream>

int main() {
    char answer = 'Y';

    switch (answer) {
        case 'y':
        case 'Y':
            std::cout << "The car starts\n";
            break;
        case 'n':
        case 'N':
            std::cout << "The car waits\n";
            break;
        default:
            std::cout << "Please type y or n\n";
            break;
    }

    return 0;
}
