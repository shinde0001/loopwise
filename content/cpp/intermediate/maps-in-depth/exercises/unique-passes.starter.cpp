#include <iostream>
#include <set>
#include <string>

int main() {
    std::string pass;
    int scans = 0;
    while (std::cin >> pass) {
        scans++;
    }
    std::cout << "different: " << scans << "\n";
    return 0;
}
