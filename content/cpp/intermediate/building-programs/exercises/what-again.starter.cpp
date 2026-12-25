#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    // For each source file: the headers whose text it receives.
    std::map<std::string, std::vector<std::string>> headers_of = {
        {"main.cpp", {"report.hpp", "wind.hpp"}},
        {"report.cpp", {"report.hpp", "wind.hpp"}},
        {"tickets.cpp", {"tickets.hpp"}},
        {"wind.cpp", {"wind.hpp"}},
    };
    std::string changed;
    std::cin >> changed;

    // Print "compile ..." for every source file that needs it, and then "link".
    std::cout << "link\n";
    return 0;
}
