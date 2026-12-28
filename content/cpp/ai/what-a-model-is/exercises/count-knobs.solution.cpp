#include <iostream>

int layer(int inputs, int neurons) {
    return neurons * (inputs + 1);
}

int main() {
    int inputs = 0;
    int hidden_neurons = 0;
    int outputs = 0;
    std::cin >> inputs >> hidden_neurons >> outputs;
    int hidden = layer(inputs, hidden_neurons);
    int output = layer(hidden_neurons, outputs);
    int all = hidden + output;
    std::cout << "hidden " << hidden << "\n";
    std::cout << "output " << output << "\n";
    std::cout << "all " << all << "\n";
    std::cout << "bytes " << all * 4 << "\n";
    return 0;
}
