#include <iostream>

int main() {
    int n = 0;
    int parts = 0;
    std::cin >> n >> parts;
    for (int part = 0; part < parts; ++part) {
        std::cout << "Test " << part << ":";
        // Print the numbers of the examples that belong to this part.
        std::cout << "\n";
    }
    return 0;
}
