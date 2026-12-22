#include <iostream>

int main() {
    int wind = 0;

    while (std::cin >> wind) {
        if (wind > 60) {
            std::cout << "STORM! Stop the line!\n";
            break;
        }
        std::cout << "Wind " << wind << ": a car leaves\n";
    }
    std::cout << "The line stands still\n";
    return 0;
}
