#include <iostream>
#include <sstream>
#include <string>

struct PriceOptions {
    int season = 0;
    bool child = false;
    bool night = false;
};

int price(int trip, PriceOptions options = {}) {
    int result = 20 + trip * 5 + options.season;
    if (options.night) {
        result = result + 3;
    }
    if (options.child) {
        result = result / 2;
    }
    return result;
}

int main() {
    std::cout << "Report: " << price(1) + price(2, {.child = true}) << "\n";
    std::string text;
    while (std::getline(std::cin, text)) {
        std::istringstream words(text);
        int trip = 0;
        words >> trip;
        PriceOptions options;
        std::string word;
        while (words >> word) {
            if (word == "child") {
                options.child = true;
            } else if (word == "night") {
                options.night = true;
            } else if (word == "season") {
                words >> options.season;
            }
        }
        std::cout << "Trip " << trip << ": " << price(trip, options) << "\n";
    }
    return 0;
}
