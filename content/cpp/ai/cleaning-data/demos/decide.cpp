#include <iostream>
#include <vector>

double mean(const std::vector<double>& values) {
    double sum = 0.0;
    for (double v : values) {
        sum += v;
    }
    return sum / static_cast<double>(values.size());
}

int main() {
    const std::vector<double> with_strange{30.1, 29.8, 71.5, 30.4, 30.2};
    const std::vector<double> without_strange{30.1, 29.8, 30.4, 30.2};
    std::cout << "keep the 71.5:      mean " << mean(with_strange) << "\n";
    std::cout << "leave the 71.5 out: mean " << mean(without_strange) << "\n";
    return 0;
}
