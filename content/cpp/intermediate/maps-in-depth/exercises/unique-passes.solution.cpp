#include <iostream>
#include <set>
#include <string>

int main() {
    std::set<std::string> passes;
    std::string pass;
    while (std::cin >> pass) {
        passes.insert(pass);
    }
    std::cout << "different: " << passes.size() << "\n";
    for (const std::string& p : passes) {
        std::cout << p << "\n";
    }
    return 0;
}
