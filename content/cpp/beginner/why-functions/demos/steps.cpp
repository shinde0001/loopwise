#include <iostream>

void ring() {
    int times = 2;
    std::cout << "Ding " << times << "\n";
}

int main() {
    int car = 7;
    ring();
    std::cout << "Car " << car << "\n";
    ring();
    return 0;
}
