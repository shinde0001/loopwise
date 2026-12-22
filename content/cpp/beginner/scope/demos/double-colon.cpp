#include <iostream>

int speed = 10;

int main() {
    int speed = 25;
    std::cout << speed << " " << ::speed << "\n";
    return 0;
}
