#include <iostream>

int half(int n) {
    return n / 2;
}

double half(int n) {
    return n / 2.0;
}

int main() {
    std::cout << half(5) << "\n";
    return 0;
}
