#include <iostream>
#include <map>
#include <set>
#include <string>

int main() {
    std::map<std::string, int> rides = {{"P-17", 3}, {"P-02", 1}};
    rides["P-40"]++;
    rides.insert({"P-02", 9});
    std::cout << "P-02: " << rides.at("P-02") << "\n";
    auto found = rides.find("P-99");
    std::cout << "P-99 known: " << (found != rides.end() ? "yes" : "no") << "\n";
    for (const auto& [pass, n] : rides) {
        std::cout << pass << " " << n << "\n";
    }
    std::set<std::string> gates = {"North", "Lake", "North"};
    gates.insert("Valley");
    std::cout << gates.size() << " gates, first: " << *gates.begin() << "\n";
    return 0;
}
