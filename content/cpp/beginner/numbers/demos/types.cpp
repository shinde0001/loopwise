#include <iostream>

int main() {
    double exact = 6.75;
    int whole = exact;
    exact = exact + 1;
    std::cout << exact << " and " << whole << "\n";

    return 0;
}
