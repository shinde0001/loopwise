#include <iostream>
#include <string>
#include <vector>

int largest_wind(const std::vector<int>& values) {
    int best = values.at(0);
    for (int v : values) {
        if (best < v) {
            best = v;
        }
    }
    return best;
}

double largest_temperature(const std::vector<double>& values) {
    double best = 0;
    for (double v : values) {
        if (best < v) {
            best = v;
        }
    }
    return best;
}

std::string largest_name(const std::vector<std::string>& values) {
    std::string best = values.at(0);
    for (const std::string& v : values) {
        if (best < v) {
            best = v;
        }
    }
    return best;
}

int main() {
    std::vector<int> wind = {35, 62, 18};
    std::vector<double> cold = {-8.5, -3.0, -12.0};
    std::vector<std::string> names = {"Edda", "Rafael", "Kofi"};
    std::cout << "Strongest wind: " << largest_wind(wind) << "\n";
    std::cout << "Warmest: " << largest_temperature(cold) << "\n";
    std::cout << "Last name: " << largest_name(names) << "\n";
    return 0;
}
