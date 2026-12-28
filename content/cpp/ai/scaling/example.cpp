#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <vector>

struct Scaler {
    double mean;
    double spread;
};

Scaler fit(const std::vector<double>& values) {
    const double n = static_cast<double>(values.size());
    const double mean = std::accumulate(values.begin(), values.end(), 0.0) / n;
    double squares = 0.0;
    for (double v : values) {
        squares += (v - mean) * (v - mean);
    }
    return {mean, std::sqrt(squares / n)};
}

double scale(const Scaler& s, double value) {
    return (value - s.mean) / s.spread;
}

int main() {
    const std::vector<double> temperature{28.0, 32.0, 28.0, 32.0};
    const std::vector<double> guests{1000.0, 3000.0, 3000.0, 1000.0};
    const double fresh_temperature = 36.0;
    const double fresh_guests = 2500.0;

    const Scaler t = fit(temperature);
    const Scaler g = fit(guests);
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "temperature: mean " << t.mean << " spread " << t.spread << "\n";
    std::cout << "guests:      mean " << g.mean << " spread " << g.spread << "\n";
    for (std::size_t i = 0; i < temperature.size(); ++i) {
        std::cout << "train " << std::setw(4) << scale(t, temperature[i]) << " " << std::setw(4)
                  << scale(g, guests[i]) << "\n";
    }
    std::cout << "fresh " << std::setw(4) << scale(t, fresh_temperature) << " " << std::setw(4)
              << scale(g, fresh_guests) << "\n";
    return 0;
}
