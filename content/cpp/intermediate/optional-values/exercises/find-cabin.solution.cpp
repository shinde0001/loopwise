#include <iostream>
#include <map>
#include <optional>
#include <string>

std::optional<int> guests_of(const std::map<std::string, int>& cabins, const std::string& name) {
    auto it = cabins.find(name);
    if (it == cabins.end()) {
        return std::nullopt;
    }
    return it->second;
}

int main() {
    std::map<std::string, int> cabins = {{"cabin1", 6}, {"cabin2", 0}, {"cabin3", 8}};
    std::string name;
    while (std::cin >> name) {
        std::optional<int> guests = guests_of(cabins, name);
        if (guests) {
            std::cout << name << ": " << *guests << " guests\n";
        } else {
            std::cout << name << ": no such cabin\n";
        }
    }
    return 0;
}
