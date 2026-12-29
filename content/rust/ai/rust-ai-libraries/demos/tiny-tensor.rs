struct Tensor {
    rows: usize,
    cols: usize,
    data: Vec<f32>,
}

impl Tensor {
    fn new(rows: usize, cols: usize, data: Vec<f32>) -> Tensor {
        assert_eq!(rows * cols, data.len());
        Tensor { rows, cols, data }
    }

    fn at(&self, row: usize, col: usize) -> f32 {
        self.data[row * self.cols + col]
    }

    fn matmul(&self, other: &Tensor) -> Tensor {
        let mut data = Vec::new();
        for r in 0..self.rows {
            for c in 0..other.cols {
                let mut sum = 0.0;
                for k in 0..self.cols {
                    sum += self.at(r, k) * other.at(k, c);
                }
                data.push(sum);
            }
        }
        Tensor::new(self.rows, other.cols, data)
    }
}

fn main() {
    // x: one row, one column. weight: one input, one output.
    let x = Tensor::new(1, 1, vec![0.5]);
    let weight = Tensor::new(1, 1, vec![2.0]);
    let p = x.matmul(&weight);
    println!("shape ({}, {}), queue {}", p.rows, p.cols, p.at(0, 0) + 6.0);

    // The same tool for a whole day at once: three requests, three rows.
    let days = Tensor::new(3, 1, vec![0.5, -0.7, 1.5]);
    let all = days.matmul(&weight);
    println!("shape ({}, {}), first column {:?}", all.rows, all.cols, all.data);
}
