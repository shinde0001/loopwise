fn main() {
    let y = [1, 1, 1, 7];
    let p = [7, 7, 1, 7];
    let mut rows_true = [[0; 2]; 2];
    let mut rows_answer = [[0; 2]; 2];
    for i in 0..4 {
        let t = (y[i] == 7) as usize;
        let a = (p[i] == 7) as usize;
        rows_true[t][a] += 1;
        rows_answer[a][t] += 1;
    }
    println!("rows = true digit:  {} {} / {} {}", rows_true[0][0], rows_true[0][1], rows_true[1][0], rows_true[1][1]);
    println!("rows = the answer:  {} {} / {} {}", rows_answer[0][0], rows_answer[0][1], rows_answer[1][0], rows_answer[1][1]);
}
