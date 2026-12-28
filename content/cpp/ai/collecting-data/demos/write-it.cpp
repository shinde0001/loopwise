#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    const std::vector<std::string> towers{
        "valley", "valley", "valley", "valley", "valley", "valley", "middle", "middle", "summit",
    };
    std::map<std::string, int> counts;
    for (const std::string& tower : towers) {
        ++counts[tower];
    }
    for (const auto& [name, count] : counts) {
        std::cout << name << ": " << count << "\n";
    }
    return 0;
}
