#include <iostream>

void valley() {
    int guests = 12;
    std::cout << "Valley: " << guests << "\n";
}

void summit() {
    int guests = 5;
    std::cout << "Summit: " << guests << "\n";
}

int main() {
    int guests = 100;
    valley();
    summit();
    std::cout << "Main: " << guests << "\n";
    return 0;
}
