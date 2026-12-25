#include <iostream>

int main() {
    int total;
    for (int i = 1; i <= 3; i++) {
        total += i;
    }
    std::cout << "total: " << total << "\n";
    return 0;
}
