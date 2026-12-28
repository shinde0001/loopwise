#include <iostream>

int main() {
    const int n = 10;
    const int train = n * 70 / 100;
    const int validation = n * 15 / 100;
    const int test = n - train - validation;
    std::cout << "train " << train << ", validation " << validation << ", test " << test << "\n";
    return 0;
}
