#include <iostream>
#include <set>
#include <string>

int main() {
    std::set<std::string> seen;
    for (std::string pass : {"P-17", "P-02", "P-17", "P-40", "P-02"}) {
        auto [place, added] = seen.insert(pass);
        std::cout << pass << (added ? " new" : " again") << "\n";
    }
    for (const std::string& pass : seen) {
        std::cout << pass << " ";
    }
    std::cout << "\n";
    return 0;
}
