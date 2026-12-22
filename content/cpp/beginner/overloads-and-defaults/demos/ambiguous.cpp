#include <iostream>

void show(int number) {
    std::cout << number << "\n";
}

void show(int number, int width = 4) {
    std::cout << number << " of width " << width << "\n";
}

int main() {
    show(24);
    return 0;
}
