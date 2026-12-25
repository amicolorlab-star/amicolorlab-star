# AMI Print Check

Extract the folder and open index.html in a modern desktop browser. Keep print.js beside it. Choose a paper size and target pixels per inch, then select one or more JPEG, PNG or WebP photos. No installation or network connection is needed.

Paper orientation follows the decoded image. Square images use portrait paper. Fill covers the paper and may crop edges. Fit centers the complete photo with equal opposite margins. A 3600 × 3600 photo on 12 × 18 inches fills at 200 PPI or fits at 300 PPI with 3 inches above and below.

The calculator uses browser-reported dimensions. It ignores printer bleed, driver scaling and nonprintable margins. It does not modify photos or assess focus or color.

Run the calculation tests with Node.js using `node test.js`. For issues, include dimensions, paper size, browser and expected result. Keep customer images private.
