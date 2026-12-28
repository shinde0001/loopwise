#include <iostream>

int main() {
    const int n = 12;
    const int parts = 4;
    for (int part = 0; part < parts; ++part) {
        std::cout << "round " << part + 1 << ": ";
        for (int i = 0; i < n; ++i) {
            std::cout << (i % parts == part ? "T" : ".");
        }
        std::cout << "\n";
    }
    return 0;
}
