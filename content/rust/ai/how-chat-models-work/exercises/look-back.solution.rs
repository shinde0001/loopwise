use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f32>().unwrap());
    let n = numbers.next().unwrap() as usize;
    let mut lists: Vec<[f32; 2]> = Vec::new();
    for _ in 0..n {
        let a = numbers.next().unwrap();
        let b = numbers.next().unwrap();
        lists.push([a, b]);
    }

    for t in 0..n {
        let mut mix = [0.0_f32; 2];
        let mut total = 0.0;
        for i in 0..=t {
            let weight = (lists[t][0] * lists[i][0] + lists[t][1] * lists[i][1]).exp();
            total += weight;
            mix[0] += weight * lists[i][0];
            mix[1] += weight * lists[i][1];
        }
        println!("{:.2} {:.2}", mix[0] / total, mix[1] / total);
    }
}
