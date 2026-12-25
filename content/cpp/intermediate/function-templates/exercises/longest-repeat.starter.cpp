#include <iostream>
#include <sstream>
#include <string>
#include <vector>

int main() {
    std::string wind_line = "";
    std::string status_line = "";
    std::getline(std::cin, wind_line);
    std::getline(std::cin, status_line);

    std::vector<int> wind;
    std::istringstream numbers(wind_line);
    int n = 0;
    while (numbers >> n) {
        wind.push_back(n);
    }
    std::vector<std::string> status;
    std::istringstream words(status_line);
    std::string word = "";
    while (words >> word) {
        status.push_back(word);
    }

    std::cout << "wind repeats: ?\n";
    std::cout << "status repeats: ?\n";
    return 0;
}
