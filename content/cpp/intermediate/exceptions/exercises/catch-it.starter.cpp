#include <iostream>
#include <string>

int main() {
    std::string word;
    int total = 0;
    while (std::cin >> word) {
        total += std::stoi(word);
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}
