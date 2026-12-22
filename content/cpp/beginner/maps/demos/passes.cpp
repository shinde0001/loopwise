#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, std::string> passes = {
        {"K-7731", "Mia Berg"},
        {"K-0012", "Bo Li"},
    };
    passes["K-5000"] = "Ada Moe";
    std::cout << passes["K-7731"] << "\n";
    std::cout << passes.size() << " passes\n";
    return 0;
}
