#include <iostream>
#include <map>
#include <string>

int main() {
    int n = 0;
    std::cin >> n;
    std::map<std::string, std::string> passes;
    for (int i = 0; i < n; i++) {
        std::string code;
        std::string name;
        std::cin >> code >> name;
        passes[code] = name;
    }

    std::string asked;
    while (std::cin >> asked) {
        if (passes.contains(asked)) {
            std::cout << asked << ": " << passes[asked] << "\n";
        } else {
            std::cout << asked << ": unknown\n";
        }
    }
    std::cout << "Passes: " << passes.size() << "\n";
    return 0;
}
