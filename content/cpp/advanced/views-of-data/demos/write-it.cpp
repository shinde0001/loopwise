#include <iostream>
#include <string>
#include <string_view>

int main() {
    std::string line = "Summit;temp;-4";
    std::string_view v = line;
    v.remove_prefix(7);
    std::cout << "[" << v << "]\n";
    v.remove_suffix(3);
    std::cout << "[" << v << "] has " << v.size() << " letters\n";
    std::string kept(v);
    std::cout << "kept: " << kept << "\n";
    return 0;
}
