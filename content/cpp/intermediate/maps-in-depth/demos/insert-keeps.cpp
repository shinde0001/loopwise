#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> rides = {{"P-17", 3}};
    rides.insert({"P-17", 50});
    std::cout << "after insert: " << rides.at("P-17") << "\n";
    rides["P-17"] = 50;
    std::cout << "after [ ]: " << rides.at("P-17") << "\n";
    std::cout << "count: " << rides.count("P-17") << " " << rides.count("P-99") << "\n";
    return 0;
}
