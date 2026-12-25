#include <iostream>
#include <sstream>
#include <string>
#include <vector>

template <typename T>
int longest_repeat(const std::vector<T>& values) {
    int best = 0;
    int run = 0;
    for (std::size_t i = 0; i < values.size(); i++) {
        if (i > 0 && values[i] == values[i - 1]) {
            run++;
        } else {
            run = 1;
        }
        if (run > best) {
            best = run;
        }
    }
    return best;
}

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

    std::cout << "wind repeats: " << longest_repeat(wind) << "\n";
    std::cout << "status repeats: " << longest_repeat(status) << "\n";
    return 0;
}
