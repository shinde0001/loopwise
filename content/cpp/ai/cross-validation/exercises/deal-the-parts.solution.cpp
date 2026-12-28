#include <iostream>

int main() {
    int n = 0;
    int parts = 0;
    std::cin >> n >> parts;
    for (int part = 0; part < parts; ++part) {
        std::cout << "Test " << part << ":";
        for (int i = 0; i < n; ++i) {
            if (i % parts == part) {
                std::cout << " " << i;
            }
        }
        std::cout << "\n";
    }
    return 0;
}
