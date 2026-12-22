#include <iostream>

int main() {
    char platform = 'B';
    bool doors_locked = true;
    bool storm = false;

    std::cout << "Platform: " << platform << "\n";
    std::cout << "Locked: " << doors_locked << "\n";
    std::cout << std::boolalpha;
    std::cout << "Locked: " << doors_locked << "\n";
    std::cout << "Storm: " << storm << "\n";

    return 0;
}
