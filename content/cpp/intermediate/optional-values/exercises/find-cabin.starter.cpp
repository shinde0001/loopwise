#include <iostream>
#include <map>
#include <optional>
#include <string>

std::optional<int> guests_of(const std::map<std::string, int>& cabins, const std::string& name) {
    return cabins.at(name);
}

int main() {
    std::map<std::string, int> cabins = {{"cabin1", 6}, {"cabin2", 0}, {"cabin3", 8}};
    std::string name;
    while (std::cin >> name) {
        std::optional<int> guests = guests_of(cabins, name);
        std::cout << name << ": " << *guests << " guests\n";
    }
    return 0;
}
