#include <iostream>

void swap_cars(int& a, int& b) {
    int spare = a;
    a = b;
    b = spare;
}

int main() {
    int left = 7;
    int right = 12;
    swap_cars(left, right);
    std::cout << left << " " << right << "\n";
    return 0;
}
