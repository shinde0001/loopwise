#include <iomanip>
#include <iostream>

int main() {
    int adults = 0;
    int children = 0;
    std::cin >> adults >> children;

    for (int a = 1; a <= adults; a++) {
        for (int c = 0; c <= children; c++) {
            std::cout << std::setw(4) << a * 12 + c * 5;
        }
        std::cout << "\n";
    }
    return 0;
}
