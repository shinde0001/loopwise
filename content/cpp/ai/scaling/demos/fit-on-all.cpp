#include <iostream>
#include <numeric>
#include <vector>

double mean(const std::vector<double>& v) {
    return std::accumulate(v.begin(), v.end(), 0.0) / static_cast<double>(v.size());
}

int main() {
    const std::vector<double> train{28.0, 32.0, 28.0, 32.0};
    const std::vector<double> test{40.0, 44.0};
    std::vector<double> all = train;
    all.insert(all.end(), test.begin(), test.end());
    std::cout << "mean of the training data: " << mean(train) << "\n";
    std::cout << "mean of training and test: " << mean(all) << "\n";
    return 0;
}
