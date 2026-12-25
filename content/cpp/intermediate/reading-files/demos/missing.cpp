#include <fstream>
#include <iostream>

int main() {
    std::ifstream in("nigth.txt");
    if (!in) {
        std::cout << "Cannot open nigth.txt\n";
    } else {
        std::cout << "Opened\n";
    }
    return 0;
}
