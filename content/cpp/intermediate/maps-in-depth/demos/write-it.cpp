#include <iostream>
#include <map>
#include <set>
#include <string>

int main() {
    std::map<std::string, std::set<std::string>> gates_of;
    gates_of["P-17"].insert("North");
    gates_of["P-17"].insert("Lake");
    gates_of["P-17"].insert("North");
    gates_of["P-02"].insert("Valley");
    for (const auto& [pass, gates] : gates_of) {
        std::cout << pass << ":";
        for (const std::string& g : gates) {
            std::cout << " " << g;
        }
        std::cout << "\n";
    }
    std::cout << "P-17 at Lake: " << gates_of["P-17"].contains("Lake") << "\n";
    return 0;
}
