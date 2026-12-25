#include <iostream>
#include <map>
#include <string>
#include <vector>

bool needs_it(const std::string& source, const std::vector<std::string>& headers, const std::string& changed) {
    if (source == changed) {
        return true;
    }
    for (const std::string& h : headers) {
        if (h == changed) {
            return true;
        }
    }
    return false;
}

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

    int count = 0;
    for (const auto& [source, headers] : headers_of) {
        if (needs_it(source, headers, changed)) {
            std::cout << "compile " << source << "\n";
            count++;
        }
    }
    if (count > 0) {
        std::cout << "link\n";
    } else {
        std::cout << "nothing to do\n";
    }
    return 0;
}
