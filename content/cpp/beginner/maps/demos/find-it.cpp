#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, std::string> passes = {{"K-7731", "Mia Berg"}, {"K-0012", "Bo Li"}};
    auto it = passes.find("K-0012");
    if (it != passes.end()) {
        std::cout << it->first << " belongs to " << it->second << "\n";
    }
    return 0;
}
